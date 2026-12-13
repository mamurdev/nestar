import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { Member } from '../../libs/dto/member/member';
import { T } from '../../libs/types/common';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  public async hashPassword(memberPassword: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return await bcrypt.hash(memberPassword, salt);
  }

  public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  public async createToken(member: Member): Promise<string> {
    // a mongoose document keeps its data in _doc
    const source: T = (member as T)['_doc'] ?? member;
    const payload: T = { ...source };
    delete payload.memberPassword;
    delete payload.accessToken;

    return await this.jwtService.signAsync(payload);
  }

  public async verifyAuth(token: string): Promise<Member> {
    return await this.jwtService.verifyAsync(token);
  }
}
