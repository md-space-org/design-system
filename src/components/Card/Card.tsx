import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export type CardProps = ComponentPropsWithoutRef<'div'>

function region(name: string) {
  const Region = forwardRef<HTMLDivElement, CardProps>(
    ({ className = '', ...props }, ref) => (
      <div {...props} ref={ref} className={`md-card${name} ${className}`} />
    ),
  )
  Region.displayName = 'Card' + name
  return Region
}

export const Card = Object.assign(region(''), {
  Header: region('-header'),
  Title: forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<'h2'>>(
    function Title({ className = '', ...props }, ref) {
      return (
        <h2 {...props} ref={ref} className={`md-card-title ${className}`} />
      )
    },
  ),
  Description: forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<'p'>>(
    function Description({ className = '', ...props }, ref) {
      return (
        <p
          {...props}
          ref={ref}
          className={`md-card-description ${className}`}
        />
      )
    },
  ),
  Content: region('-content'),
  Footer: region('-footer'),
})
