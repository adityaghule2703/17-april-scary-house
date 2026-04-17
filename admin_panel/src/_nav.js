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
    component: CNavGroup,
    name: 'Manager',
    to: '/manager',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Manager',
        to: '/theme/addmanager',
      },
      {
        component: CNavItem,
        name: 'View Manager',
        to: '/theme/viewmanager',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Operator',
    to: '/operator',
    icon: <CIcon icon={cilUserPlus} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Operator',
        to: '/theme/addoperator',
      },
      {
        component: CNavItem,
        name: 'View Operator',
        to: '/theme/viewoperator',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Game',
    to: '/game',
    icon: <CIcon icon={cilGamepad} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Game',
        to: '/theme/addgame',
      },
      {
        component: CNavItem,
        name: 'View Game',
        to: '/theme/viewgame',
      },
    ],
  },

  {
    component: CNavGroup,
    name: 'Movie',
    to: '/movie',
    icon: <CIcon icon={cilMovie} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Movie',
        to: '/theme/addmovie',
      },
      {
        component: CNavItem,
        name: 'View Movie',
        to: '/theme/viewmovie',
      },
    ],
  },

  {
    component: CNavGroup,
    name: 'Discount Type',
    to: '/discounttype',
    icon: <CIcon icon={cilDollar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add Discount Type',
        to: '/theme/adddiscount',
      },
      {
        component: CNavItem,
        name: 'View Discount Type',
        to: '/theme/viewdiscount',
      },
    ],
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
      {
        component: CNavItem,
        name: 'Add Expenses Category',
        to: '/theme/addexpensecategory',
      },
      {
        component: CNavItem,
        name: 'Expenses Category',
        to: '/theme/viewexpensecategory',
      },
    ],
  },

  {
    component: CNavGroup,
    name: 'Reports',
    to: '/reports',
    icon: <CIcon icon={cilGraph} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Game Reports',
        to: '/theme/gamereports',
      },
      {
        component: CNavItem,
        name: 'Movie Reports',
        to: '/theme/moviereports',
      },
      {
        component: CNavItem,
        name: 'Combine Reports',
        to: '/theme/combinedreports',
      },
      {
        component: CNavItem,
        name: 'Operator Game Reports',
        to: '/theme/operatorreports',
      },
      {
        component: CNavItem,
        name: 'Operator movie Reports',
        to: '/theme/operatormoviereports',
      },
      {
        component: CNavItem,
        name: 'Game Ticketwise Reports',
        to: '/theme/gameticketwisereport',
      },
      {
        component: CNavItem,
        name: 'Movie Ticketwise Reports',
        to: '/theme/movieticketwisereport',
      },
    ],
  },
]

export default _nav
