
import {configureStore} from '@reduxjs/toolkit'
import counterreducer from './features/CounterSlice'
export const store=configureStore({
    reducer:{
        counter:counterreducer
    }
})