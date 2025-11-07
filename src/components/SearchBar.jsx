import React from "react"


export default function SearchBar({ value, onChange }) {
    return (
      <input
  aria-label="Search projects"
  className="border p-2 rounded w-full"
  placeholder="Search..."
  type="text"
  value={value}
  onChange={(e) => onChange(e.target.value)}
/>

    )
}