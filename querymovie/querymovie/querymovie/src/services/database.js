import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'qm_users';

// Hash simples para não salvar senha em texto puro
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // converte pra 32bit
  }
  return hash.toString(16);
}

// Gera um ID único simples
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// Busca todos os usuários
async function getUsers() {
  try {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Salva a lista de usuários
async function saveUsers(users) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Registra um novo usuário
// Retorna { success: true, user } ou { success: false, error: '...' }
export async function registerUser(username, password) {
  if (!username || username.trim().length < 3) {
    return { success: false, error: 'Nome de usuário deve ter pelo menos 3 caracteres.' };
  }
  if (!password || password.length < 6) {
    return { success: false, error: 'Senha deve ter pelo menos 6 caracteres.' };
  }

  const users = await getUsers();

  const alreadyExists = users.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase()
  );
  if (alreadyExists) {
    return { success: false, error: 'Este nome de usuário já está em uso.' };
  }

  const newUser = {
    id: generateId(),
    username: username.trim(),
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  await saveUsers([...users, newUser]);

  // Retorna sem a senha
  const { password: _, ...safeUser } = newUser;
  return { success: true, user: safeUser };
}

// Faz login
// Retorna { success: true, user } ou { success: false, error: '...' }
export async function loginUser(username, password) {
  if (!username || !password) {
    return { success: false, error: 'Preencha usuário e senha.' };
  }

  const users = await getUsers();

  const found = users.find(
    (u) =>
      u.username.toLowerCase() === username.trim().toLowerCase() &&
      u.password === hashPassword(password)
  );

  if (!found) {
    return { success: false, error: 'Usuário ou senha incorretos.' };
  }

  const { password: _, ...safeUser } = found;
  return { success: true, user: safeUser };
}