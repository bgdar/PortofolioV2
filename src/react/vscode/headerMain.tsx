
import { useEffect, useMemo, useState } from "react";

import { VscVscode } from "react-icons/vsc";

import CardMenu from "./headerMainComponets/cardMenu";
import { editMenuItems , fileMenuItems } from "./headerMainComponets/dstMenu";
import { type BottonsType } from "./headerMainComponets/types";

type MenuOpenType = {
  isOpen: boolean;
  name: string;
};

const HeaderMain = () => {

  const [isMenuOpen, setIsMenuOpen] = useState<MenuOpenType>({ isOpen: false, name: "" });

  const [xOffset, setXOffset] = useState<number>(0);


  const handlerOpenMenu = (name: string) => {
    setIsMenuOpen(prev => ({
      isOpen: prev.name === name ? !prev.isOpen : true, // toggle jika sama, buka baru jika beda
      name
    }));

  }

const menuItems : BottonsType[] = useMemo(() => {
  switch (isMenuOpen.name) {
    case "file":
      return fileMenuItems;
    case "edit":
      return editMenuItems;
    default:
      return [];
  }
}, [isMenuOpen.name]);

useEffect(()=>{
  if (!isMenuOpen.isOpen) {
    setXOffset(0); // jika tida di buka balig lagi ke 0
    return 
  }

  switch (isMenuOpen.name) {
    case "file":
      setXOffset(0);
      break;
    case "edit":
      setXOffset(50);
      break;

    default:
      break;
  }

},[isMenuOpen.name, isMenuOpen.isOpen])


  return (
    <>
      <header style={styles.header}>
        {/* Bagian Kiri: Logo & Menu */}
        <div style={styles.leftSection}>
          <VscVscode size={18} />
          <ul style={styles.menuList}>
            <li style={styles.menuItem} onClick={() => handlerOpenMenu("file")}>File</li>
            <li style={styles.menuItem} onClick={() => handlerOpenMenu("edit")} >Edit</li>
            <li style={styles.menuItem}>Selection</li>
            <li style={styles.menuItem}>View</li>
            <li style={styles.menuItem}>Go</li>
            <li style={styles.menuItem}>Run</li>
            <li style={styles.menuItem}>Terminal</li>
            <li style={styles.menuItem}><a style={styles.link} href="/info/vscode">Help</a></li>
          </ul>
        </div>
        {/* Bagian Tengah: Judul File / Search Bar */}
        <div style={styles.centerSection}>
          <div style={styles.searchBar}>
            App.tsx - Project-VSCode - Visual Studio Code
          </div>
        </div>

        {/* Bagian Kanan: Kontrol Window */}
        <div style={styles.rightSection}>
          <div style={styles.windowBtn}>
            <p>VscChromeMinimize</p>
          </div>
          <div style={styles.windowBtn}>
            <p>VscChromeMaximize</p>
          </div>
          <div style={{ ...styles.windowBtn, ...styles.closeBtn }}>
            <p>VscChromeClose</p>
          </div>
        </div>

        {/* Menu Menu  */}

        {isMenuOpen.isOpen && (
          <div style={{ ...styles.cardMenu, left: `${xOffset}px` }}>
            <CardMenu buttons={menuItems} />
          </div>
        )}
      </header>
    </>
  );
}

type StyleType = {
  header: React.CSSProperties;
  leftSection: React.CSSProperties;
  menuList: React.CSSProperties;
  menuItem: React.CSSProperties;
  centerSection: React.CSSProperties;
  searchBar: React.CSSProperties;
  rightSection: React.CSSProperties;
  windowBtn: React.CSSProperties;
  closeBtn: React.CSSProperties;
  cardMenu: React.CSSProperties;
  link: React.CSSProperties;
};

const styles: StyleType = {
  header: {
    backgroundColor: '#000000', // Hitam
    height: '35px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 0 0 10px',
    color: '#FFFFFF', // Putih
    fontSize: '13px',
    borderBottom: '1px solid #808080', // Abu-abu
    userSelect: 'none',
    position: "relative",
    fontFamily: "JetBrainsMono Nerd Font, monospace",
    zIndex: 10,
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    flex: 1
  },
  menuList: {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    gap: '12px'
  },
  menuItem: {
    cursor: 'pointer',
    color: '#FFFFFF' // Putih
  },
  centerSection: {
    flex: 2,
    display: 'flex',
    justifyContent: 'center'
  },
  link :{
    color: '#FFFFFF',
    textDecoration: 'none',
  
  },
  searchBar: {
    backgroundColor: '#808080', // Abu-abu
    color: '#FFFFFF', // Putih
    padding: '2px 80px',
    borderRadius: '6px',
    fontSize: '12px',
    border: '1px solid #00FFFF', // Sian (Aksen)
    cursor: 'text'
  },
  rightSection: {
    display: 'flex',
    height: '100%',
    alignItems: 'center'
  },
  windowBtn: {
    width: '45px',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  closeBtn: {
    backgroundColor: 'transparent',
    // Hover effect biasanya ditangani CSS, jika ingin merah gunakan:
    // ':hover': { backgroundColor: '#FF0000' }
  },
  cardMenu: {
    position: "absolute",
    top: "100%", // tepat di bawah header
    transition : 'all 0.2s',
    marginTop: "2px",
    zIndex: 50,
  }
}


export default HeaderMain;
