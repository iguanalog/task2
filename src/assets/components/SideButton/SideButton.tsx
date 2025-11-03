import React from 'react'
import './SideButton.css'

interface SideButtonProps {
  label: string
  href?: string
  extra?: React.ReactNode
}

export default function SideButton({ label, href = '#', extra }: SideButtonProps) {
  return (
    <div className="side-btn">
      <a className="side-link" href={href} tabIndex={0}>
        {label}
      </a>

      <div className="side-popover" role="dialog" aria-hidden={!extra}>
        <div className="side-popover-inner">
          {extra}
        </div>
      </div>
    </div>
  )
}
