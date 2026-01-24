import { FaFileCode, FaMagnifyingGlass } from "react-icons/fa6";
import { BiSolidExtension } from "react-icons/bi";
import { VscSourceControl , VscSettingsGear , VscDebugAlt , VscAccount } from "react-icons/vsc";
type PropsType = {
  handlerIsNavContentOpen: () => void;
}

const NavbarMain = ({ handlerIsNavContentOpen }: PropsType) => {

  return (
    <nav style={styles.nav}>
      <div style={styles.topGroup}>
        <button onClick={handlerIsNavContentOpen} style={{ ...styles.iconWrapper, ...styles.active }}>
          <FaFileCode color="#ffffff" size={24} />
        </button>
        <div style={styles.iconWrapper}>
          <FaMagnifyingGlass size={24} color={"#fffff"} />
        </div>
        <div style={styles.iconWrapper}>
          <VscSourceControl size={24} colorProfile={"light"} color="#fffff" />
        </div>
        <div style={styles.iconWrapper}>

          <VscDebugAlt size={24} colorProfile={"light"} color="#fffff" />

        </div>
        <div style={styles.iconWrapper}>
          <BiSolidExtension size={24} color={"#fffff"} />
        </div>
      </div>

      {/* Grup Bawah: Akun & Pengaturan */}
      <div style={styles.bottomGroup}>
        <div style={styles.iconWrapper}>
        <VscAccount size={24} color="#ffffff"/>
        </div>
        <div style={styles.iconWrapper}>
        
        <VscSettingsGear size={24} color="#ffffff"/>
        </div>
      </div>
    </nav>
  );
}

type StyleType = {
  nav: React.CSSProperties;
  topGroup: React.CSSProperties;
  bottomGroup: React.CSSProperties;
  iconWrapper: React.CSSProperties;
  active: React.CSSProperties;
};

const styles: StyleType = {
  nav: {
    backgroundColor: '#333333', // Warna dasar Activity Bar VS Code
    width: '48px',
    border: "2px solid",
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderRight: '1px solid #2b2b2b'
  },
  topGroup: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
    gap: '5px'
  },
  bottomGroup: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
    gap: '5px'
  },
  iconWrapper: {
    width: '100%',
    height: '48px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: '0.2s',
  },
  active: {
    borderLeft: '2px solid #fff', // Indikator menu yang aktif
  }
};

export default NavbarMain;
