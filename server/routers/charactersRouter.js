import { Router } from 'express';
import db from '../database/connection.js';

const router = Router();

// ================== character endpoints ================== //
//all characters for a user
router.get('/characters', async (req, res) => {
  const userId = req.session.user_id;
  try {
    const [response] = await db.execute(`SELECT * FROM characters WHERE user_id = ?`, [userId]);

    res.send(response);
  } catch (error) {
    res.status(400).send({ ok: false, message: `Couldn't find characters, try again.` });
  }
});

//get specific character
router.get('/characters/:characterid', async (req, res) => {
  const { characterid } = req.params;
  try {
    const [response] = await db.execute(`SELECT * FROM characters WHERE id = ?`, [characterid]);

    res.send(response[0]);
  } catch (error) {
    res.status(400).send({ ok: false, message: `Couldn't find character, try again.` });
  }
});

// create new character
router.post('/characters', async (req, res) => {
  const user_id = req.session.user_id;
  const {
    name,
    level,
    race,
    class_name,
    str_score = 10,
    dex_score = 10,
    con_score = 10,
    int_score = 10,
    wis_score = 10,
    cha_score = 10,
  } = req.body;
  try {
    await db.execute(
      `INSERT INTO characters (
        user_id, name, level, race, class_name, str_score, dex_score, con_score, int_score, wis_score, cha_score)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        name,
        level,
        race,
        class_name,
        str_score,
        dex_score,
        con_score,
        int_score,
        wis_score,
        cha_score,
      ],
    );
    res.status(200).send({ ok: true, message: `${name} added to the database` });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

//update character
router.put('/characters/:characterid', async (req, res) => {
  const { characterid } = req.params;
  const {
    name,
    level,
    race,
    class_name,
    str_score,
    dex_score,
    con_score,
    int_score,
    wis_score,
    cha_score,
  } = req.body;

  try {
    await db.execute(
      `UPDATE characters SET name = ?, level = ?, race = ?, class_name = ?, str_score = ?, dex_score = ?, con_score = ?, int_score = ?, wis_score = ?, cha_score = ?
        WHERE id = ?`,
      [
        name,
        level,
        race,
        class_name,
        str_score,
        dex_score,
        con_score,
        int_score,
        wis_score,
        cha_score,
        characterid,
      ],
    );
    res.status(200).send({ ok: true, message: `${name} has been updated` });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

//delete character:
router.delete('/characters/:characterid', async (req, res) => {
  const { characterid } = req.params;

  try {
    await db.execute(`DELETE FROM characters WHERE id = ? `, [characterid]);

    res.status(200).send({ ok: true, message: `${characterid} has been deleted` });
  } catch (error) {
    res.status(400).send({ ok: false, message: 'Something went wrong on the server, try again.' });
  }
});

export default router;
