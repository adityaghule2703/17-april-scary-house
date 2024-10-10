import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilSpeedometer, cilGraph } from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _navmall = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/malldashboard',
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
        to: '/theme/gamemallreports',
      },
      {
        component: CNavItem,
        name: 'Movie Reports',
        to: '/theme/moviemallreports',
      },
      {
        component: CNavItem,
        name: 'Combine Reports',
        to: '/theme/combineReports',
      },
    ],
  },
]

export default _navmall
