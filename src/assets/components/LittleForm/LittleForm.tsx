interface LittleFormProps {
  changeName?: (name: string) => void
}

export default function LittleForm({ changeName }: LittleFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const el = form.elements.namedItem('name') as HTMLInputElement | null
    const value = el ? el.value : ''
    changeName?.(value)
  }

  return (
    <form className="little-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" name="name" required />

      <button type="submit">Submit</button>
    </form>
  )
}
