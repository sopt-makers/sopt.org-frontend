import { IconChevronLeft, IconChevronRight } from '@sopt-makers/icons';
import { UIEvent, useRef, useState } from 'react';
import * as S from './style';

interface ProjectImagesProps {
  images: string[];
  name: string;
}

export default function ProjectImages({ images, name }: ProjectImagesProps) {
  const track = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const updateCurrentIndex = ({ currentTarget }: UIEvent<HTMLDivElement>) =>
    setCurrentIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));

  const scrollToImage = (index: number) => {
    const slides = track.current;
    if (!slides) return;
    slides.scrollTo({ left: index * slides.clientWidth, behavior: 'smooth' });
  };

  return (
    <S.Cover>
      <S.Slides ref={track} onScroll={updateCurrentIndex}>
        {images.map((image, index) => (
          <S.Slide
            key={`${index}-${image}`}
            src={image}
            alt={`${name} 프로젝트 이미지 ${index + 1}`}
          />
        ))}
      </S.Slides>
      {hasMultipleImages && (
        <>
          {currentIndex > 0 && (
            <S.ImageArrow
              type="button"
              aria-label="이전 이미지"
              data-direction="prev"
              onClick={() => scrollToImage(currentIndex - 1)}
            >
              <IconChevronLeft css={{ width: 30, height: 30 }} />
            </S.ImageArrow>
          )}
          <S.ImageArrow
            type="button"
            aria-label="다음 이미지"
            data-direction="next"
            disabled={currentIndex === images.length - 1}
            onClick={() => scrollToImage(currentIndex + 1)}
          >
            <IconChevronRight css={{ width: 30, height: 30 }} />
          </S.ImageArrow>
          <S.ImageCounter>
            {currentIndex + 1} / {images.length}
          </S.ImageCounter>
        </>
      )}
    </S.Cover>
  );
}
