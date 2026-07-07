function Button({ as: Component = 'button', variant = 'primary', className = '', ...props }) {
  const variantClass = variant === 'secondary' ? 'button-secondary' : ''

  return <Component className={`button ${variantClass} ${className}`.trim()} {...props} />
}

export default Button
