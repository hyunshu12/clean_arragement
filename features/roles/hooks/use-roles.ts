'use client';

import { useAppStore } from '@/store/app-store';

export const useRoles = () => {
  const { state, actions } = useAppStore();

  return {
    roles: state.document.roles,
    addRole: actions.addRole,
    addRolesBulk: actions.addRolesBulk,
    updateRole: actions.updateRole,
    removeRole: actions.removeRole,
  };
};
