const Header = ({title="Default Title"}) => {
    // const headerStyle = {
    //     backgroundColor : 'royalblue',
    //     color : '#fff'
    //   };
  return (
    <header >
        <h1>
          {title}
        </h1>
    </header>
  )
}

//this won't work on strict mode
// Header.defaultProps = {
//   title : ""
// }
export default Header