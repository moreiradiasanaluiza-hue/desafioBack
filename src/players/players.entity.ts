export interface Player {
  id: number;
  nickname: string;
  idade: number;
  jogoFavorito: string;
  vitorias: number;
  derrotas: number;
  equipe: string;
}

export interface CreatePlayerDto {
  nickname: string;
  idade: number;
  jogoFavorito: string;
  vitorias?: number;
  derrotas?: number;
  equipe: string;
}

export interface UpdatePlayerDto {
  nickname?: string;
  idade?: number;
  jogoFavorito?: string;
  vitorias?: number;
  derrotas?: number;
  equipe?: string;
}