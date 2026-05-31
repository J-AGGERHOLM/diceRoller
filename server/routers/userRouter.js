import { Router } from 'express';
import db from '../database/connection.js';
import { hashPassword } from '../util/bcryptCompare.js';

const router = Router();

// ================== user endpoints ================== //

router.get('/users', async (req, res) => {
  const [response] = await db.execute(`SELECT * FROM users`);

  res.send(response);
});

router.get('/users/:userid', async (req, res) => {
  const { userid } = req.params;

  const [response] = await db.execute(`SELECT * FROM users where id = ?`, [userid]);

  res.send(response);
});

router.post('/users', async (req, res) => {
  const { username, password, role } = req.body;
  const hashedPassword = await hashPassword(password);
  try {
    const [response] = await db.execute(
      `INSERT INTO users (
        username, password, role)
        Values (?, ?, ?)`,
      [username, hashedPassword, role],
    );

    res.status(200).send({ ok: true, message: 'User has been added to the database' });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

router.put('/users/:userid', async (req, res) => {
  const { userid } = req.params;
  const { username, password, role } = req.body;
  const hashedPassword = await hashPassword(password);
  try {
    await db.execute(`UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?`, [
      username,
      hashedPassword,
      role,
      userid,
    ]);

    res.status(200).send({ ok: true, message: `${username} user was updated` });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

router.delete('/users/:userid', async (req, res) => {
  const { userid } = req.params;
  try {
    await db.execute(`DELETE FROM users WHERE id = ?`, [userid]);
    res.status(200).send({ ok: true, message: 'user was deleted' });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

export default router;
