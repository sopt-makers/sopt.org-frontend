import { BASE_URL } from '@src/lib/constants/client';
import axios from 'axios';
import qs from 'qs';
import {
  GetProjectDetailResponse,
  ProjectAPI,
  ProjectCategoryType,
  ProjectListParams,
  ProjectPlatformType,
  ProjectResponse,
} from '../../types/project';

const client = axios.create({ baseURL: BASE_URL });

const getProjectDetail = async (projectId: number): Promise<GetProjectDetailResponse> => {
  const { data } = await client.get(`/projects/${projectId}`);
  const dataServiceType = data.serviceType;

  const serviceType = Array.isArray(dataServiceType) ? dataServiceType : [dataServiceType];

  return { project: { ...data, serviceType } };
};

const getProjectList = async ({
  category = ProjectCategoryType.ALL,
  platform = ProjectPlatformType.ALL,
  ...params
}: ProjectListParams): Promise<ProjectResponse> => {
  const parameter = qs.stringify({
    filter: category === ProjectCategoryType.ALL ? undefined : category,
    platform: platform === ProjectPlatformType.ALL ? undefined : platform,
    ...params,
  });
  const { data } = await client.get(`/projects?${parameter}`);
  return data;
};

export const remoteProjectAPI: ProjectAPI = {
  getProjectDetail,
  getProjectList,
};
