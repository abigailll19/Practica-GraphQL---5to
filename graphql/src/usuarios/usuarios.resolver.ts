import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { Usuario } from './entities/usuario.entity';
import { ServiceHttp } from 'src/servicios/http.service';

@Resolver(() => Usuario)
export class UsuariosResolver {
  constructor(private readonly serviceHttp: ServiceHttp) {}

  @Query(() => [Usuario], { name: 'usuarios' })
  findAll() {
    return this.serviceHttp.findAllUsuarios();
  }

  @Query(() => Usuario, { name: 'usuario' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.serviceHttp.findUsuario(id);
  }
}
