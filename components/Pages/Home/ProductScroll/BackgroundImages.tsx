import cx from 'classnames'
import { FC } from 'react'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { ScrollSectionProps } from '~/components/Pages/Home/ProductScroll/types'
import useIsVisible from '~/hooks/useIsVisible'

const BackgroundImages: FC<ScrollSectionProps> = ({ progress }) => {
  const isVisible = useIsVisible(1)

  return (
    <div className="absolute left-0 top-0 flex aspect-video w-full overflow-hidden h-[100lvh] min-h-[720px]">
      <div className="w-[50%] overflow-hidden h-[100lvh]">
        <OptimisedImage
          layout="cover"
          alt="Product"
          src="/img/home/glow-serum/left.png"
          hasLoadAnimation={false}
          imgClassName="absolute top-0 left-0 min-w-[calc(clamp(900px,1*60vw,60vw))] 4xl:min-w-[calc(clamp(900px,1*55vw,1550px))] "
          className={cx(
            'absolute top-0 h-full min-w-[60%] -translate-x-[20%] [transition:transform_10s_linear,opacity_0.3s_ease]',
            {
              'xxs:translate-x-0': isVisible,
            },
          )}
          style={{
            transform: `translateX(-${100 * progress}%)`,
          }}
          containerStyle={{
            left: `-${100 * progress}%`,
            height: '100lvh',
          }}
        />
      </div>
      <OptimisedImage
        alt="Product"
        src="/img/home/glow-serum/right.jpg"
        layout="cover"
        hasLoadAnimation={false}
        priority
        imgClassName={cx(
          'absolute min-w-[125vw] [transition:transform_10s_linear,opacity_0.3s_ease]',
          {
            'xxs:-translate-x-[20%]': isVisible,
          },
        )}
        className="w-[50%] overflow-hidden"
        style={{
          minWidth: `calc(clamp(125vw, 70% * ${1 + progress * 1.4}, 3450px))`,
        }}
        containerStyle={{
          minWidth: `calc(50% * ${1 + progress * 2.1})`,
          height: '100lvh',
        }}
      />
    </div>
  )
}

export default BackgroundImages
