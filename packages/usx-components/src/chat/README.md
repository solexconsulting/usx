# Chat integration

Chat renders host-supplied data in React and Django. The [browser modules](../../../usx/README.md#optional-chat) handle controls, formatting and events. The host owns navigation, drafts, delivery, permissions and persistence.

## Render a launcher

```jsx
import { Chat } from '@solexllc/usx-react/chat';

<Chat
  id="support"
  currentUserId="visitor"
  side="top"
  align="end"
  summaryProps={{ className: 'my-launcher', children: 'Contact support' }}
>
  <button type="button">Request a callback</button>
</Chat>
```

```django
{% load usx_components %}
{% dict children='Contact support' className='my-launcher' as launcher %}
{% chat id='support' currentUserId='visitor' side='top' align='end' summaryProps=launcher %}
  <button type="button">Request a callback</button>
{% endchat %}
```

Use a document-unique `id` and a stable participant key for `currentUserId`. Chat and ChatWindow pass `summaryProps` to Popover's Summary. The default text is **Open chat**. Supply `summaryProps.ariaLabel` for an icon-only launcher. For a floating launcher, put Chat inside a fixed container.

Chat's children appear above the composer. ChatWindow's children fill the body. At 35rem and below, the open window fills the viewport while the history or directory scrolls.

## Connect host state

Supply `view`, `activeConversationId` and `activeThreadId` for the selected content. Listen on Chat or a stable ancestor. The [example host](stories/ChatStoryHost.jsx) keeps changes in memory.

| Event | Host response |
| --- | --- |
| `usx:chat-navigate` | Render the requested view with the conversation, participant or thread ID. |
| `usx:chat-recipients-change` | Update `recipientIds` and recipient-dependent permissions without leaving the draft. |
| `usx:chat-send` | Cancel for host submission. Send `text` and `files`, correlate via `clientMessageId` and render delivery state. |
| `usx:chat-retry` | Retry the original payload using `messageId` or `clientMessageId`. |
| `usx:chat-forward` | Select a recipient and create a draft. |
| `usx:chat-message-action` | Handle `actionId` for `messageId` and any surrounding `conversationId` or `threadRootId`. |
| `usx:chat-directory-action` | Handle `actionId` for a conversation or participant from its row or window header. |
| `usx:chat-reaction` | Update the selected reaction and count. |
| `usx:chat-option` | Handle a suggestion or choice. Cancel to override filling the composer. |
| `usx:chat-load-older` | Fetch history using the IDs and cursor, then restore the supplied anchor. |

For new messages, use the `contacts` view and [ChatComposer recipient fields](../chat-composer/README.md). The host decides whether to create or reuse a conversation. Save drafts and staged files across view changes. Reset the form after accepting a send and keep the original files for retries. Conversations and contacts can override attachment availability.

## Actions and threads

Provide `actions: [{ id, label, disabled? }]` on messages, conversations or contacts. The host defines action IDs and handles authorization, confirmation and updates, including read state. The enhancer closes the menu and restores focus before dispatch. Row actions are siblings of the navigation control.

A conversation shares its actions between its directory row and open header. Standalone ChatWindow accepts `conversationActions` with `conversationId` alongside Copy conversation and the custom `actions` slot.

For message actions, the first defined list wins, including for replies.

1. `message.actions`
2. The sender's `participant.messageActions`
3. The conversation's `messageActions.sent` or `messageActions.received`
4. Chat's matching `messageActions` default

Omit a list to inherit or pass `[]` to suppress host actions. Copy, forward, reactions and replies have separate settings. Enable `allowThreads` on Chat or a conversation for delivered messages. Threads cannot nest. Pending and failed messages must be delivered first.

## Messages and history

- Use `children` for the message body. Strings use Chat formatting by default. Use JSX for rich React content or trusted Django fragments with `formatText: false`. Supply `exportText` for copying and forwarding.
- Chat groups messages by sender and timestamp. Standalone ChatMessage accepts `message.groupPosition` values `single`, `first`, `middle` and `last`. Use ISO timestamps with `Z` or an explicit offset. Missing zones mean UTC, fractions truncate to milliseconds and invalid dates stay ungrouped. Displayed `timeLabel` and `sentAt` remain unchanged.
- Set `avatarProps.statusRingColor` and `statusLabel` for presence. Directory defaults map online to success and away to warning. An explicit `contentClassName` replaces default colors, including an empty string.
- Chat starts at the latest message and follows new messages only when the reader was already at the bottom. Set `firstUnreadMessageId` for the divider. The host updates read state and counts.
- Call `captureChatScroll` from `@solexllc/usx/js/chat` before changing history, or use the anchor from the load event. Call `restoreChatScroll` after markup updates, including loading and error states. Thread anchors identify replies. Failed automatic loads require explicit retry.

## Standalone parts and tests

Each part lives in a sibling `chat-*` folder. See the [contract](config.json) and each part's config for defaults and parent relationships. Keep ChatDirectoryItem, ChatMessage, ChatHistory, ChatControls and ChatAttachment inside lists. ChatAttachments supplies the attachment list. Message actions are visible standalone and appear on hover, focus or touch inside ChatMessage.

The [Django context](../../../../apps/storybook-django/project/components/chat_component.py) derives markup from props. Run `node packages/usx-react/test/chat-contract-check.mjs` for React prop and interaction checks. Add direct [parity cases](../../../../scripts/tests/fixtures/renderer-parity/chat.jsx) for renderer regressions and [HTML plays](stories/Chat.HTML.stories.jsx) for browser events.
