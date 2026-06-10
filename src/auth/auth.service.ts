import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
constructor(private readonly userService : UserService){}
 
 async registerUser(registerUserData: { name: string; email: string; pass: string })
   {
     console.log('user:',registerUserData);
      const salt = 10;
      const hash = await bcrypt.hash(registerUserData.pass, salt)

     return this.userService.createUser({...registerUserData , pass :hash});
   }

   findAllUsers() {
     return this.userService.findAll();
   }

   findOneUser(id: string) {
     return this.userService.findOne(id);
   }

  update(id: string, updateData: { name: string }) {
    return this.userService.update(id, updateData);
  }

  Delete(id: string){
    return this.userService.delete(id);
  }
}

