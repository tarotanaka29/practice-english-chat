# API設計書

## 1. 概要
本ドキュメントは「AI チャット英語学習システム」のAPI仕様を定義するものである。
バックエンドは Next.js Server Actions を用いて実装するため、本設計書ではクライアントから呼び出される各Actionの仕様を定義する。
`documents/要件定義書.md` の内容を元に作成されている。

## 2. 認証
- 認証は [Supabase Auth](https://supabase.com/docs/guides/auth) を利用して行う。
- メールアドレス/パスワード認証、および主要なソーシャルログイン（Google, GitHubなど）に対応する。
- API（Server Actions）へのリクエストは、Supabaseクライアントを通じて自動的に認証情報（JWT）が付与される。
- サーバーサイドでは、リクエストからユーザー情報を取得し、各ユーザーに紐づくデータ操作のみを許可する。

## 3. API（Server Actions）仕様

### 3.1. チャット

#### 3.1.1. AIからの提案取得
ユーザーの入力に基づき、AIからの学習提案を取得する。

- **Action名:** `getAiSuggestions`
- **概要:** ユーザーからのメッセージを元に、Vercel AI SDKを通じてLLMに問い合わせ、英語学習に関する3つの提案を生成する。
- **入力 (引数):**
  - `userMessage` (string): ユーザーが入力したテキスト。
- **出力 (返り値):**
  - `Promise<Array<{ english: string, japanese: string }>>`: AIによって生成された英語例文と日本語訳のペアの配列。
- **エラーハンドリング:**
  - LLMとの通信に失敗した場合はエラーをスローする。

### 3.2. ブックマーク

#### 3.2.1. ブックマーク一覧取得
ログイン中のユーザーが登録したブックマークの一覧を取得する。

- **Action名:** `getBookmarks`
- **概要:** ログインユーザーIDに紐づくブックマークデータをデータベースから取得する。
- **入力 (引数):** なし
- **出力 (返り値):**
  - `Promise<Array<{ id: number, english: string, japanese: string, created_at: string }>>`: ブックマークデータの配列。
- **認証:** 必須

#### 3.2.2. ブックマーク登録
新しい提案メッセージをブックマークとして保存する。

- **Action名:** `addBookmark`
- **概要:** ログインユーザーのブックマークとして、新しい英語表現をデータベースに登録する。
- **入力 (引数):**
  - `english` (string): 登録する英語例文。
  - `japanese` (string): 登録する日本語訳。
- **出力 (返り値):**
  - `Promise<{ id: number, english: string, japanese: string, created_at: string }>`: データベースに登録されたブックマークデータ。
- **認証:** 必須

#### 3.2.3. ブックマーク削除
登録済みのブックマークを削除する。

- **Action名:** `deleteBookmark`
- **概要:** 指定されたIDのブックマークをデータベースから削除する。削除は、そのブックマークを所有するログインユーザーからのみ実行可能。
- **入力 (引数):**
  - `id` (number): 削除対象のブックマークID。
- **出力 (返り値):** `Promise<void>`
- **認証:** 必須

## 4. データモデル (Supabase)

### 4.1. `bookmarks` テーブル
| カラム名 | データ型 | 説明 | 制約 |
|---|---|---|---|
| `id` | `bigint` | 主キー | Primary Key, Generated always as identity |
| `user_id` | `uuid` | ユーザーID | Foreign Key (references `auth.users.id`) |
| `english_sentence` | `text` | 英語例文 | Not Null |
| `japanese_translation` | `text` | 日本語訳 | Not Null |
| `created_at` | `timestamp with time zone` | 作成日時 | Not Null, default `now()` |
