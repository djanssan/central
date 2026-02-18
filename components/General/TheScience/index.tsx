import cx from 'classnames'
import { FC } from 'react'
import { useInView } from 'react-intersection-observer'
import Button from '~/components/General/Button'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'

interface TheScienceProps {
  backgroundImage: string
  subheading: string
  title: string
  description: string
  descriptionClassName?: string
  titleClassName?: string
}

const TheScience: FC<TheScienceProps> = ({
  backgroundImage,
  subheading,
  title,
  description,
  descriptionClassName,
  titleClassName,
}) => {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={cx('relative h-[720px] overflow-hidden border-t border-mid-grey transition-[opacity] duration-2500', {
        'opacity-0': !inView,
      })}
    >
      <OptimisedImage
        src={backgroundImage}
        alt=""
        layout="cover"
        className="pointer-events-none left-0 top-0 h-full w-full xxs:absolute"
      />
      <Container className="flex h-full items-center justify-center py-[120px]">
        <header className="flex w-full max-w-[680px] flex-col items-center gap-y-6 text-center text-white">
          <small className="text-caption-caps">{subheading}</small>
          <div
            className={cx(
              'flex h-[99px] w-full max-w-[786px] items-center justify-center rounded-[72px] border border-white px-[30px] [background:linear-gradient(91deg,rgba(255,255,255,0.20)11.43%,rgba(255,255,255,0.00)83.33%)]',
              titleClassName
            )}
          >
            <h2 className="text-display-m">{title}</h2>
          </div>
          <p
            className={cx('whitespace-pre-wrap transition-[opacity] delay-1000 duration-2500', descriptionClassName, {
              'opacity-0': !inView,
            })}
          >
            {description}
          </p>
          <Button>Read More</Button>
        </header>
      </Container>
    </section>
  )
}

export default TheScience
