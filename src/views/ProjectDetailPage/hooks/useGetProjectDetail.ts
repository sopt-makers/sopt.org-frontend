import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { api } from '@src/lib/api';
import axios from 'axios';

// 존재하지 않는 프로젝트를 조회하면 API가 404 대신 401을 반환합니다.
const isNotFoundError = (error: unknown) =>
  axios.isAxiosError(error) && [401, 404].includes(error.response?.status ?? 0);

export default function useGetProjectDetail() {
  const router = useRouter();
  const id = Number(router.query.id);
  const isInvalidId = router.isReady && !Number.isInteger(id);

  const { data, isError, error } = useQuery({
    queryKey: ['getProjectDetail', id],
    queryFn: () => api.projectAPI.getProjectDetail(id),
    enabled: router.isReady && !isInvalidId,
  });

  return { project: data?.project, isError, isNotFound: isInvalidId || isNotFoundError(error) };
}
