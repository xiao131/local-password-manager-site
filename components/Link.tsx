/* eslint-disable jsx-a11y/anchor-has-content */
import { AnchorHTMLAttributes } from 'react'

type CustomLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string
}

const CustomLink = ({ href, className, ...rest }: CustomLinkProps) => {
  const combinedClassName = ['break-words', className].filter(Boolean).join(' ')
  const isExternalLink = href && !href.startsWith('/') && !href.startsWith('#')

  if (isExternalLink) {
    return (
      <a
        className={combinedClassName}
        target="_blank"
        rel="noopener noreferrer"
        href={href}
        {...rest}
      />
    )
  }

  return <a className={combinedClassName} href={href} {...rest} />
}

export default CustomLink
