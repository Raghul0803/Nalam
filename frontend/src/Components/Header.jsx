import { React , useState} from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import SideBar from './SideBar'

function Header() {
  
    const [open, setOpen] = useState(false);
  return (
    <>
    
      <button onClick={() => { setOpen(true) }} className="mt-3 ml-3 text-xl fixed cursor-pointer">
        <GiHamburgerMenu />
      </button>
      <SideBar open={open} setOpen={setOpen} />
    </>
  )
}

export default Header