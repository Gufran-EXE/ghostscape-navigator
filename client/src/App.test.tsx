import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { act } from 'react';
import * as fc from 'fast-check';
import Landing from './pages/Landing';
import Browser from './pages/Browser';
import About from './pages/About';

// Feature: ui-routing, Property 1: SPA Navigation Consistency
// For any navigation action (link click, back button, forward button), 
// the application should update the route and render the appropriate component 
// without triggering a full page reload, and the browser URL should reflect the new route.
// Validates: Requirements 2.1, 2.2, 2.4

describe('Property 1: SPA Navigation Consistency', () => {
  // Define valid routes in the application
  const validRoutes = ['/', '/browser', '/about'];
  
  // Generator for valid route paths
  const routeArbitrary = fc.constantFrom(...validRoutes);
  
  afterEach(() => {
    cleanup();
  });
  
  it('should navigate to any valid route and render the correct component without page reload', () => {
    fc.assert(
      fc.property(routeArbitrary, (route) => {
        // Create a memory router with the specified initial route
        const router = createMemoryRouter(
          [
            { path: '/', element: <Landing /> },
            { path: '/browser', element: <Browser /> },
            { path: '/about', element: <About /> },
          ],
          {
            initialEntries: [route],
            initialIndex: 0,
          }
        );

        // Render the router
        const { container, unmount } = render(<RouterProvider router={router} />);

        // Verify that the component rendered (no crash)
        expect(container).toBeTruthy();

        // Verify the correct component is rendered based on the route
        if (route === '/') {
          // Landing page should have the main title (exact text from Landing.tsx)
          expect(screen.getByText('WELCOME TO GHOSTSCAPE NAVIGATOR')).toBeInTheDocument();
        } else if (route === '/browser') {
          // Browser page should have the browser chrome with correct placeholder
          expect(screen.getByPlaceholderText('Enter a haunted URL...')).toBeInTheDocument();
        } else if (route === '/about') {
          // About page should have about content
          expect(screen.getByText('About Ghostscape Navigator')).toBeInTheDocument();
        }

        // Verify the router's current location matches the expected route
        expect(router.state.location.pathname).toBe(route);
        
        // Clean up after each property test iteration
        unmount();
      }),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });

  it('should navigate between routes without page reload', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.array(routeArbitrary, { minLength: 2, maxLength: 5 }),
        async (routes) => {
          // Create a memory router starting at the first route
          const router = createMemoryRouter(
            [
              { path: '/', element: <Landing /> },
              { path: '/browser', element: <Browser /> },
              { path: '/about', element: <About /> },
            ],
            {
              initialEntries: [routes[0]],
              initialIndex: 0,
            }
          );

          const { unmount } = render(<RouterProvider router={router} />);

          // Navigate through each route in sequence
          for (let i = 1; i < routes.length; i++) {
            const targetRoute = routes[i];
            
            // Navigate to the target route wrapped in act
            await act(async () => {
              router.navigate(targetRoute);
            });
            
            // Wait for navigation to complete
            await waitFor(() => {
              expect(router.state.location.pathname).toBe(targetRoute);
            });

            // Verify the correct component is rendered
            if (targetRoute === '/') {
              expect(screen.getByText('WELCOME TO GHOSTSCAPE NAVIGATOR')).toBeInTheDocument();
            } else if (targetRoute === '/browser') {
              expect(screen.getByPlaceholderText('Enter a haunted URL...')).toBeInTheDocument();
            } else if (targetRoute === '/about') {
              expect(screen.getByText('About Ghostscape Navigator')).toBeInTheDocument();
            }
          }
          
          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should handle browser back/forward navigation correctly', { timeout: 15000 }, async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.array(routeArbitrary, { minLength: 3, maxLength: 5 }),
        async (routes) => {
          // Create a memory router with multiple history entries
          const router = createMemoryRouter(
            [
              { path: '/', element: <Landing /> },
              { path: '/browser', element: <Browser /> },
              { path: '/about', element: <About /> },
            ],
            {
              initialEntries: routes,
              initialIndex: routes.length - 1, // Start at the last route
            }
          );

          const { unmount } = render(<RouterProvider router={router} />);

          // Verify we're at the last route
          expect(router.state.location.pathname).toBe(routes[routes.length - 1]);

          // Go back through history
          for (let i = routes.length - 2; i >= 0; i--) {
            await act(async () => {
              router.navigate(-1); // Go back
            });
            
            await waitFor(() => {
              expect(router.state.location.pathname).toBe(routes[i]);
            });
          }

          // Go forward through history
          for (let i = 1; i < routes.length; i++) {
            await act(async () => {
              router.navigate(1); // Go forward
            });
            
            await waitFor(() => {
              expect(router.state.location.pathname).toBe(routes[i]);
            });
          }
          
          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });
});
