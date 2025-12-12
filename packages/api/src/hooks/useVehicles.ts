import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { get, post, put } from '../client';
import type { Vehicle } from '@vehiclerental/types';

export const useVehicles = () =>
  useQuery(['vehicles'], () => get<Vehicle[]>('vehicles').then((r) => r.data));

export const useCreateVehicle = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<Vehicle>) => post<Vehicle>('vehicles', payload),
    onSuccess: () => qc.invalidateQueries(['vehicles'])
  });
};

export const useUpdateVehicle = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<Vehicle> }) =>
      put<Vehicle>(`vehicles/${id}`, payload),
    onSuccess: () => qc.invalidateQueries(['vehicles'])
  });
};
