import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const AddManager = React.lazy(() => import('./views/theme/NavigationPages/AddManager'))
const ManagerView = React.lazy(() => import('./views/theme/View/ManagerView'))
const AddOperator = React.lazy(() => import('./views/theme/NavigationPages/AddOperator'))
const OperatorView = React.lazy(() => import('./views/theme/View/OperatorView'))
const AddGame = React.lazy(() => import('./views/theme/NavigationPages/AddGame'))
const ViewGame = React.lazy(() => import('./views/theme/View/ViewGame'))
const UpdateGame = React.lazy(() => import('./views/theme/View/UpdateGame'))
const AddMovie = React.lazy(() => import('./views/theme/NavigationPages/AddMovie'))
const ViewMovie = React.lazy(() => import('./views/theme/View/ViewMovie'))
const UpdateMovie = React.lazy(() => import('./views/theme/View/UpdateMovie'))
const AddDiscount = React.lazy(() => import('./views/theme/NavigationPages/AddDiscountType'))
const ViewDiscount = React.lazy(() => import('./views/theme/View/ViewDiscount'))
const AddExpenseForm = React.lazy(() => import('./views/theme/NavigationPages/AddExpense'))
const ExpenseView = React.lazy(() => import('./views/theme/View/ExpenseView'))
const AddExpenseCategory = React.lazy(() => import('./views/theme/NavigationPages/ExpenseCategory'))
const ExpenseCategoryView = React.lazy(() => import('./views/theme/View/ExpenseCategoryView'))
const GameReports = React.lazy(() => import('./views/theme/View/ViewGameReports'))
const MovieReports = React.lazy(() => import('./views/theme/View/ViewMovieReport'))
const CombinedReports = React.lazy(() => import('./views/theme/View/ViewCombinedReports.js'))
const OperatorReports = React.lazy(() => import('./views/theme/View/ViewOperatorReport'))
const OperatorGameReports = React.lazy(() => import('./views/theme/View/ViewOperatorGameReport'))
const GameTicketWiseReports = React.lazy(() => import('./views/theme/View/GameTicketWiseReport.js'))
const MovieTicketWiseReports = React.lazy(() => import('./views/theme/View/MovieTicketWiseReport.js'))

const routes = [
  { path: '/', exact: true, name: 'Dashboard' },
  { path: '/dashboard', name: 'Dashboard', element: <Dashboard /> },
  { path: '/theme/addmanager', name: 'Add Manager', element: <AddManager /> },
  { path: '/theme/viewmanager', name: 'View Manager', element: <ManagerView /> },
  { path: '/theme/addoperator', name: 'Add Operator', element: <AddOperator /> },
  { path: '/theme/viewoperator', name: 'View Operator', element: <OperatorView /> },
  { path: '/theme/addgame', name: 'Add Game', element: <AddGame /> },
  { path: '/theme/viewgame', name: 'View Game', element: <ViewGame /> },
  { path: '/theme/updategame/:id', name: 'Update Game', element: <UpdateGame /> },
  { path: '/theme/addmovie', name: 'Add Movie', element: <AddMovie /> },
  { path: '/theme/viewmovie', name: 'View Movie', element: <ViewMovie /> },
  { path: '/theme/updatemovie/:id', name: 'Update Movie', element: <UpdateMovie /> },
  { path: '/theme/adddiscount', name: 'Add Discount', element: <AddDiscount /> },
  { path: '/theme/viewdiscount', name: 'View Discount', element: <ViewDiscount /> },
  { path: '/theme/addexpense', name: 'Add Expense', element: <AddExpenseForm /> },
  { path: '/theme/viewexpense', name: 'View Expense', element: <ExpenseView /> },
  {
    path: '/theme/addexpensecategory',
    name: 'Add Expense Category',
    element: <AddExpenseCategory />,
  },
  {
    path: '/theme/viewexpensecategory',
    name: 'View Expense Category',
    element: <ExpenseCategoryView />,
  },
  { path: '/theme/gamereports', name: 'Game Reports Section', element: <GameReports /> },
  { path: '/theme/moviereports', name: 'Movie Reports Section', element: <MovieReports /> },
  {
    path: '/theme/combinedreports',
    name: 'Combined Reports Section',
    element: <CombinedReports />,
  },
  {
    path: '/theme/operatorreports',
    name: 'Operator Reports Section',
    element: <OperatorReports />,
  },
  {
    path: '/theme/operatormoviereports',
    name: 'Operator Movie Reports Section',
    element: <OperatorGameReports />,
  },
  {
    path: '/theme/gameticketwisereport',
    name: 'Game Ticketwise Reports Section',
    element: <GameTicketWiseReports />,
  },
  {
    path: '/theme/movieticketwisereport',
    name: 'movie Ticketwise Reports Section',
    element: <MovieTicketWiseReports />,
  },
]

export default routes
