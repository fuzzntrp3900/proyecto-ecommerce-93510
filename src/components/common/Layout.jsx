

const Layout = (props) => {
    const {children} = props;
  return (
    <main className="container-fluid px-0 d-flex flex-column align-items-center justify-content-center flex-grow-1">
        {children}
    </main>
  )
}

export default Layout;