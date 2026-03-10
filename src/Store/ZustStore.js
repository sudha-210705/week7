import {create} from 'zustand'

//create state
export const useTest=create((set)=>({
    //state
    x:10,
    y:20,
    user:{
        name:"bhargavi",
        age:20
    },
    //functions to modify state
    incrementx:()=>set((state)=>({x: state.x+1})),
    decrementx:()=>set((state)=>({x: state.x-1})),
    incrementy:()=>set((state)=>({y: state.y+1})),
    incrementXByValue:(v)=>set((state)=>({x:state.x+v})),
    createUser:()=>set(state=>({user:{...state.user,age:21,name:"anvi"}}))

}))

