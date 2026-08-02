import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import store from "../redux/store";
// rootstate tipi tanımla
export type RootState = ReturnType<typeof store.getState>

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector


//appDispatch tipi tanımla
export type AppDispatch = typeof store.dispatch


 export const useAppDispatch = () => useDispatch<AppDispatch>()