import { element } from 'prop-types'
import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const GameTicket = React.lazy(() => import('./views/theme/NavigationPages/GenerateGameTicket'))
const GameViewTicket = React.lazy(() => import('./views/theme/View/GameTicketView'))
const TicketView = React.lazy(() => import('./views/theme/View/TicketPreview'))
const GameTicketPrint = React.lazy(() => import('./views/theme/View/GameTicketPrint'))
const GameTicketsTable = React.lazy(() => import('./views/theme/View/GameTickets'))
const MovieTicketsTable = React.lazy(() => import('./views/theme/View/MovieTicket'))
const MovieTicketPrint = React.lazy(() => import('./views/theme/NavigationPages/MovieTicketForm'))
const MovieTicket = React.lazy(() => import('./views/theme/NavigationPages/GenerateMovieTicket'))
const AddExpenseForm = React.lazy(() => import('./views/theme/NavigationPages/AddExpense'))
const ExpenseView = React.lazy(() => import('./views/theme/View/ExpenseView'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: <Dashboard /> },
  { path: '/theme/gameticket/:id', name: 'Generate Game Ticket', element: <GameTicket /> },
  { path: '/theme/gameviewticket', name: 'Generate Game Ticket view', element: <GameViewTicket /> },
  { path: '/theme/viewticket', name: 'Generate Ticket view', element: <TicketView /> },
  { path: '/theme/gameticketprint', name: 'Print Game Ticket', element: <GameTicketPrint /> },
  { path: '/theme/gametickets', name: 'All Game Ticket', element: <GameTicketsTable /> },
  { path: '/theme/movietickets', name: 'All Game Ticket', element: <MovieTicketsTable /> },
  { path: '/theme/runningshow', name: 'Generate Movie Ticket', element: <MovieTicket /> },
  { path: '/theme/movieticketprint/:id', name: 'Generate Ticket', element: <MovieTicketPrint /> },
  { path: '/theme/addexpense', name: 'Add Expense', element: <AddExpenseForm /> },
  { path: '/theme/viewexpense', name: 'View Expense', element: <ExpenseView /> },
]

export default routes
