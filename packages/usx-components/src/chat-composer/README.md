# ChatComposer

Use [Chat assets](../../../usx/README.md#optional-chat) even for a standalone composer. Import `ChatComposer` from `@solexllc/usx-react/chat` or use the Django tag.

```tsx
<ChatComposer id="support" allowAttachments allowFormatting />
```

```django
{% load usx_components %}
{% chat_composer id='support' allowAttachments=True allowFormatting=True %}{% endchat_composer %}
```

The form ID is `<id>-composer`. Listen for [Chat events](../chat/README.md#connect-host-state) on the form or surrounding Chat. Set `formAction` for native submission.

- `value` seeds the text and takes precedence over `defaultValue`. Use `isThread` and `threadRootId` for replies.
- `allowAttachments` adds each selection to the staged FileList. Removing a row removes its input file. `allowFormatting` enables the toolbar and shortcuts. Both default to false. Supply `emojiPack` for picker and shortcode options or `[]` to hide the picker.
- For a new conversation, pass `recipientIds` or connect selectable ChatDirectory checkboxes via `formId`. Native submissions repeat `recipientIds` fields. Enhanced submissions include `event.detail.recipientIds` in `usx:chat-send`. `requireRecipients` blocks sending until someone is selected while allowing drafts.
- Use `conversationId` for an existing conversation. Single-recipient integrations can still use `recipientId`.
