import { useDispatch,useSelector, type TypedUseSelectorHook } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"



type DispatchType = () => AppDispatch
export const useTaskDispatch :DispatchType = useDispatch

export const useTaskSelector : TypedUseSelectorHook<RootState> = useSelector