type User = {
  id: number;
  accountId: number;
  userId: string;
  name: string;
  email: string;
  phone: number;
  joiningDate: string;
  userImage: string[];
  status: string;
};


export interface IUsersSlice  {
    userRoles:any;
    userRolesLoading:boolean;
    userRolesError:any;
    create:any;
    createLoading:boolean;
    createError:any;
     users: User[];
  from: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  userById:any,
  userByIdLoading:boolean,
  userByIdError:any,
  updateUser:any;
  updateUserLoading:boolean;
  updateUSerError:any;
  updateStatus:any;
  updateStatusLoading:boolean;
  updateStatusError:any,
  userCount:any,
  userCountLoading:boolean,
  userCountError:any,

   accountData:any,
  accountDataLoading:boolean,
  accountDataError:any
}