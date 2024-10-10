import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilChart,
  cilCreditCard,
  cilCursor,
  cilDollar,
  cilDrop,
  cilGamepad,
  cilGraph,
  cilMovie,
  cilPuzzle,
  cilSpeedometer,
  cilUser,
  cilUserPlus,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'PANEL',
  },

  {
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
    component: CNavItem,
    name: 'Generate Ticket',
    to: '/theme/viewticket',
  },
  {
    icon: <CIcon icon={cilMovie} customClassName="nav-icon" />,
    component: CNavItem,
    name: 'Current Show',
    to: '/theme/runningshow',
  },
  {
    icon: <CIcon icon={cilMovie} customClassName="nav-icon" />,
    component: CNavItem,
    name: 'Game Tickets',
    to: '/theme/gametickets',
  },
  {
    icon: <CIcon icon={cilMovie} customClassName="nav-icon" />,
    component: CNavItem,
    name: 'Movie Tickets',
    to: '/theme/movietickets',
  },

  {
    component: CNavGroup,
    name: 'Expenses',
    to: '/expenses',
    icon: <CIcon icon={cilChart} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Expense Management',
        to: '/theme/addexpense',
      },
      {
        component: CNavItem,
        name: 'Expenses Report',
        to: '/theme/viewexpense',
      },
    ],
  },
]

export default _nav
