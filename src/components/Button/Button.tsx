import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}

export const Button = ({ children, variant = 'primary' }: ButtonProps) => {
  const base = "px-4 py-2 rounded-xl font-medium transition-all"

  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-black hover:bg-gray-300"
  }

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  )
}