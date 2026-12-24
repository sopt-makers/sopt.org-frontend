import { ActivityScheduleItemType } from '@src/lib/types/admin';
import * as S from './style';

type ScheduleContentProps = {
  schedules: ActivityScheduleItemType[];
};

// new Date('2026-10-03')은 시간대에 따라 하루 전 날짜가 될 수 있어, 문자열에서 월과 일을 바로 읽습니다.
const parseMonthDay = (date: string) => date.slice(5, 10).split('-').map(Number);

const formatDate = (startDate: string, endDate: string | null): string => {
  const [startMonth, startDay] = parseMonthDay(startDate);

  if (!endDate) return `${startMonth}월 ${startDay}일`;

  const [endMonth, endDay] = parseMonthDay(endDate);

  if (startMonth === endMonth) return `${startMonth}월 ${startDay}~${endDay}일`;
  return `${startMonth}월 ${startDay}일 ~ ${endMonth}월 ${endDay}일`;
};

const ITEMS_PER_COLUMN = 8;

const ScheduleContent = ({ schedules }: ScheduleContentProps) => {
  const boxes = [schedules.slice(0, ITEMS_PER_COLUMN), schedules.slice(ITEMS_PER_COLUMN)];

  return (
    <S.ScheduleContent>
      {boxes.map((box, boxIdx) => (
        <S.ScheduleBox key={boxIdx}>
          {box.map((item, idx) => (
            <S.ScheduleItem key={idx}>
              <S.ScheduleDate>{formatDate(item.startDate, item.endDate)}</S.ScheduleDate>
              <S.ScheduleName>{item.name}</S.ScheduleName>
            </S.ScheduleItem>
          ))}
        </S.ScheduleBox>
      ))}
    </S.ScheduleContent>
  );
};

export default ScheduleContent;
