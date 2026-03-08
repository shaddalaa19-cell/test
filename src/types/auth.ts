import {FailedLoginInterface,SuccessLoginInterface} from "@/Interfaces/Logininterface";
import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
export const authOptions: AuthOptions =({
    providers:[
        CredentialsProvider({
            name:"Route",
            credentials:{
                email:{},
                password:{},
            },
            async authorize(values) {
                 const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin' , {
                    method:"POST", 
                    headers:{"content-Type" : "application/json"},
                    body:JSON.stringify
                    ({email : values?.email ,
                        password: values?.password,
                    })
                });
                const payload: SuccessLoginInterface | FailedLoginInterface = await response.json();
                if(payload.message == 'success'){
                    return{
                        id:payload.user.email,
                        user : payload.user,
                        token:payload.token
                    };
                }else{
                    throw new Error(payload.message)
                }
            }
        })
    ],
    callbacks:{
        async jwt({token , user : userResponse}){
           if(userResponse) {
                token.user = userResponse.user;
                token.token = userResponse.token;
           }
            return token;
        },

    async session({session , token}){
            if(token){
                session.user = token.user;
                session.token = token.token;
            }
           return session
        },

    },
    pages:{
        signIn : '/login',
        error : '/login'
    },
    secret:process.env.NEXTAUTH_SECRET,
});