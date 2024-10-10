import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  CCardText,
  CSidebar,
  CSidebarBrand,
  CSidebarFooter,
  CSidebarHeader,
  CSidebarToggler,
} from '@coreui/react'
import { AppSidebarNav } from './AppSidebarNav'
import navigationMain from '../_navmain'
import navigationMall from '../mall/_navmall'

const AppSidebar = ({ role }) => {
  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)

  const navigation = role === 'mall' ? navigationMall : navigationMain

  return (
    <CSidebar
      className="border-end"
      colorScheme="dark"
      position="fixed"
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand to="/">
          <CCardText
            style={{ fontSize: '25px', textDecoration: 'none !important', fontWeight: 'bold' }}
          >
            SCARY HOUSE
          </CCardText>
        </CSidebarBrand>
      </CSidebarHeader>
      <AppSidebarNav items={navigation} />
      <CSidebarFooter className="border-top d-none d-lg-flex">
        <CSidebarToggler
          onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
          visible={sidebarShow} // Use sidebarShow state to determine visibility
        />
      </CSidebarFooter>
    </CSidebar>
  )
}

export default React.memo(AppSidebar)
