import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilSpeedometer, cilGraph } from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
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
    ],
  },
]

export default _nav
