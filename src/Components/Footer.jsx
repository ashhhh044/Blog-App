import React from 'react'

function Footer() {
    const date = new Date().getFullYear()-1;
    // console.log(date);
  return (
    <>
      <footer className="bg-[var(--color-card-bg)] rounded-lg mt-2 sticky bottom-0">
        <div className="h-16 items-center flex justify-center p-4">
          <p className="text-[var(--color-title)] text-xl font-semibold">&copy; {date} Blog App</p>
        </div>
      </footer>
    </>
  )
}

export default Footer
