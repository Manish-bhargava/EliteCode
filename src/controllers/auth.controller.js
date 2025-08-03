import bcrypt from 'bcrypt';
import { db } from '../libs/db.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  const { username, password, name } = req.body;
  try {
    const existingUser = await db.user.findUnique({
      where: { email: username },
    });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await db.user.create({
      data: {
        name,
        email: username,
        password: hashedPassword,
        role: 'USER',
      },
    });
    const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });
    res.cookie('token', token, { httpOnly: true, sameSite: 'Strict', secure:process.env.NODE_ENV === 'production' ,maxAge: 3600000 }); // 1 hour
    res.status(201).json({ message: 'User registered successfully', user: {
        id: newUser.id, 
        name: newUser.name,
        email: newUser.email,
        image: newUser.image,
        role: newUser.role,
        createdAt: newUser.createdAt,
        updatedAt: newUser.updatedAt
    } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const login = async (req, res) => {
    const { username, password ,email} = req.body;
    try {
        const user = await db.user.findUnique({
            where: { email: username || email },
        });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });
        res.cookie('token', token, { httpOnly: true, sameSite: 'Strict', secure:process.env.NODE_ENV === 'production' ,maxAge: 3600000 }); // 1 hour
        res.status(200).json({ message: 'Login successful', user: {
            id: user.id, 
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
export const logout = async (req, res) => {
    try{
        res.clearCookie('token', { httpOnly: true, sameSite: 'Strict', secure:process.env.NODE_ENV === 'production' });
        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
export const check=async (req, res) => {
    try {
        res.status(200).json({ message: 'User is authenticated', user: req.user }); 
        
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
}}
export const getProfile = async (req, res) => {};
export const updateProfile = async (req, res) => {};
export const deleteAccount = async (req, res) => {};

