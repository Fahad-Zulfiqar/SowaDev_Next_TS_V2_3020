
export interface DashboardPurchaseGroupPayload {
    data: {
      SEARCH: string;
      ORDER: string;
      RNUM_FROM: string;
      RNUM_TO: string;
      OFFSET: string;
      ACTIVE_FLAG: string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
  }