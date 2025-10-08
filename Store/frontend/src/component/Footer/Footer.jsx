const Footer = () => {
  return (
    <div className='bg-zinc-800 text-white px-8 py-4'
      style={{
        position: "fixed",
        left: 0,
        bottom: 0,
        width: "100%",
        height: "60px", // yahi height parent mein bhi use karo
        zIndex: 1000
      }}
    >
      <h1 className='text-xl font-semibold text-center'>&copy; 2025 made by Deepak kumar</h1>
    </div>
  )
}



export default Footer;  