import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const GameReports = React.lazy(() => import('./views/theme/View/ViewGameReports'))
const MovieReports = React.lazy(() => import('./views/theme/View/ViewMovieReport.js'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/theme/gamereports', name: 'Game Reports Section', element: GameReports },
  { path: '/theme/moviereports', name: 'Movie Reports Section', element: MovieReports },
]

export default routes
