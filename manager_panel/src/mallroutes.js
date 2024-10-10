// Example of correct export in mallroutes.js
import React from 'react'
const MallDashboard = React.lazy(() => import('./mall/views/malldashboard/MallDashboard'))
const GameMallReports = React.lazy(() => import('./mall/views/theme/page/ViewGameReports'))
const MovieMallReports = React.lazy(() => import('./mall/views/theme/page/ViewMovieReport'))
const CombineMallReports = React.lazy(() => import('./mall/views/theme/page/CombinedReports'))

const mallroutes = [
  { path: '/malldashboard', name: 'Dashboard', element: <MallDashboard /> },
  { path: '/theme/gamemallreports', name: 'Game Reports Section', element: <GameMallReports /> },
  { path: '/theme/moviemallreports', name: 'Movie Reports Section', element: <MovieMallReports /> },
  { path: '/theme/combineReports', name: 'Movie Reports Section', element: <CombineMallReports /> },
]

export default mallroutes
