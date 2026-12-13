import Image from 'next/image'

// Both layers use the same source and crop. The second restores the sign inside its outline.
export default function FramedImage({ src, alt, sizes, focus = 'center', priority, calmRegion }) {
  const style = { objectFit: 'cover', objectPosition: focus }
  return (
    <>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={style}
        className={calmRegion ? 'ed-photo__context' : undefined} />
      {calmRegion && (
        <Image src={src} alt="" aria-hidden="true" fill sizes={sizes} priority={priority}
          className="ed-photo__sign" style={{ ...style, clipPath: `polygon(${calmRegion})` }} />
      )}
    </>
  )
}
