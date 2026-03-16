import { combineReducers, configureStore } from "@reduxjs/toolkit";
import Cart  from "../Reducer/Cart";
import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage"


const config = {
    key :"root",
    storage,
}

const allReducers = combineReducers({
    productCart : Cart
})

const reducers = persistReducer(config, allReducers)

const Store = configureStore( {
    reducer : reducers

});


export default Store;