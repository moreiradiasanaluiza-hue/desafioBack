import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePlayerDto, Player, UpdatePlayerDto } from './players.entity.js';

@Injectable()
export class PlayersService {
  private players: Player[] = [];

  private nextId = 1;

  private validateStats(vitorias?: number, derrotas?: number): void {
    if (vitorias !== undefined && vitorias < 0) {
      throw new BadRequestException(
        'O número de vitórias não pode ser negativo.',
      );
    }
    if (derrotas !== undefined && derrotas < 0) {
      throw new BadRequestException(
        'O número de derrotas não pode ser negativo.',
      );
    }
  }

  private calculateWinRate(vitorias: number, derrotas: number): number {
    const totalPartidas = vitorias + derrotas;
    if (totalPartidas === 0) {
      return 0;
    }
    return Number(((vitorias / totalPartidas) * 100).toFixed(2));
  }

  private formatPlayer(player: Player) {
    return {
      ...player,
      taxaVitorias: this.calculateWinRate(player.vitorias, player.derrotas),
    };
  }

  findAll(jogoFavorito?: string, sort?: string) {
    let result = [...this.players];

    if (jogoFavorito) {
      const term = jogoFavorito.trim().toLowerCase();
      result = result.filter(
        (p) => p.jogoFavorito.toLowerCase() === term,
      );
    }

    if (sort === 'vitorias') {
      result.sort((a, b) => b.vitorias - a.vitorias);
    }

    return result.map((p) => this.formatPlayer(p));
  }

  findOne(id: number) {
    const player = this.players.find((p) => p.id === id);
    if (!player) {
      throw new NotFoundException(`Jogador com ID ${id} não encontrado.`);
    }
    return this.formatPlayer(player);
  }

  create(dto: CreatePlayerDto) {
    const vitorias = dto.vitorias ?? 0;
    const derrotas = dto.derrotas ?? 0;

    this.validateStats(vitorias, derrotas);

    if (!dto.nickname || !dto.jogoFavorito || !dto.equipe) {
      throw new BadRequestException(
        'Campos obrigatórios: nickname, jogoFavorito e equipe.',
      );
    }

    if (dto.idade === undefined || dto.idade <= 0) {
      throw new BadRequestException('A idade deve ser maior que zero.');
    }

    const newPlayer: Player = {
      id: this.nextId++,
      nickname: dto.nickname,
      idade: dto.idade,
      jogoFavorito: dto.jogoFavorito,
      vitorias,
      derrotas,
      equipe: dto.equipe,
    };

    this.players.push(newPlayer);
    return this.formatPlayer(newPlayer);
  }

  update(id: number, dto: UpdatePlayerDto) {
    const index = this.players.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Jogador com ID ${id} não encontrado.`);
    }

    this.validateStats(dto.vitorias, dto.derrotas);

    if (dto.idade !== undefined && dto.idade <= 0) {
      throw new BadRequestException('A idade deve ser maior que zero.');
    }

    const updated: Player = {
      ...this.players[index],
      ...dto,
      id: this.players[index].id,
    };

    this.players[index] = updated;
    return this.formatPlayer(updated);
  }

  remove(id: number) {
    const index = this.players.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Jogador com ID ${id} não encontrado.`);
    }

    const [removed] = this.players.splice(index, 1);
    return {
      mensagem: 'Jogador removido com sucesso.',
      jogadorRemovido: this.formatPlayer(removed),
    };
  }
}