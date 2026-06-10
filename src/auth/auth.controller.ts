import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

constructor(private readonly authService : AuthService){   }

 @Post('register')
 register(@Body() registerUserData: { name: string; email: string; pass: string }) {
    const result = this.authService.registerUser(registerUserData);
    return result;
 }

 @Get('users')
 findAll() {
    return this.authService.findAllUsers();
 }

 @Get('users/:id')
 findone(@Param('id') id: string) {
    return this.authService.findOneUser(id);
 }

 @Put('users/:id')
 update(@Param('id') id: string, @Body() updateData: { name: string })
  {
   
    const result = this.authService.update(id, updateData,);
    return result;
 }
 @Delete('users/:id')
 Delete(@Param('id') id:string)
 {
    const result = {message:"record delete"}
    return result;
 }

}
