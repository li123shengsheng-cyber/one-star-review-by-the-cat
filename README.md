[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/li123shengsheng-cyber/one-star-review-by-the-cat/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/li123shengsheng-cyber/one-star-review-by-the-cat/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

# One-Star Review, Written by the Cat

A tiny, deterministic Node program that writes one short one-star review — in the voice of a house cat reviewing its owner's work-from-home setup — to `/output/entry.txt`.

## The review

> "1 star. He works from home yet serves lunch late, steals my warm keyboard and chair, then mutes me on Zoom for objecting."

121 characters, 23 words, a single line.

## Why it lands

- **Clear feline grievance, escalating:** the human is home all day *yet* lunch is still late — then he "steals" the cat's warm keyboard and chair, treating the cat's rightful property as his desk setup.
- **Unmistakably cat:** feeding time, warm spots, and claimed furniture carry the complaint; no human reviewer would phrase it this way.
- **Concrete home-office detail:** keyboard, chair, and Zoom are all named, so the grievance feels lived in.
- **Punchline that closes the loop:** the cat is muted on Zoom *for objecting* — punished on a work call for filing exactly this complaint, which makes the review itself the act of defiance.

## How to run

Requires Node 22 or later (standard library only, nothing to install):

```sh
node main.ts
```

This writes the review to `/output/entry.txt` (UTF-8, single line). The program self-checks before writing: the text must be 1–130 characters, not only whitespace, and contain no line breaks, so the output always passes the competition gate.

## License

MIT — see [LICENSE](LICENSE).
