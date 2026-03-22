import env from '#start/env'
import jwt from 'jsonwebtoken'

export type JwtPayload = {
  sub: number
  tenantId: number
  email: string
  roleIds: number[]
  type: 'access' | 'refresh'
}

export default class JwtService {
  static signAccessToken(payload: Omit<JwtPayload, 'type'>) {
    const expiresIn = env.get('JWT_ACCESS_TTL') as jwt.SignOptions['expiresIn']

    return jwt.sign(
      { ...payload, type: 'access' },
      env.get('JWT_ACCESS_SECRET').release(),
      { expiresIn }
    )
  }

  static signRefreshToken(payload: Omit<JwtPayload, 'type'>) {
    const expiresIn = env.get('JWT_REFRESH_TTL') as jwt.SignOptions['expiresIn']

    return jwt.sign(
      { ...payload, type: 'refresh' },
      env.get('JWT_REFRESH_SECRET').release(),
      { expiresIn }
    )
  }

  static verifyAccessToken(token: string) {
    return jwt.verify(token, env.get('JWT_ACCESS_SECRET').release()) as unknown as JwtPayload
  }

  static verifyRefreshToken(token: string) {
    return jwt.verify(token, env.get('JWT_REFRESH_SECRET').release()) as unknown as JwtPayload
  }
}
