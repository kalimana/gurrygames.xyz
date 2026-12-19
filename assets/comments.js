/* Project Deak comment section: fake seeded thread plus local guest posting. */
(function () {
  'use strict';

  var AVATARS = {
    green: 'assets/frog.png',
    red: 'assets/frog-red.png',
    gold: 'assets/frog-gold.png',
    blue: 'assets/frog-blue.png',
    cyan: 'assets/frog-cyan.png'
  };
  var AVATAR_KEYS = ['green', 'red', 'gold', 'blue', 'cyan'];
  var DAY = 86400000;
  var MAX_BODY = 1000;

  var THREADS = {
    projectdeak: [
      {
        id: 'pd-1',
        author: 'mothmilk_',
        avatar: 'blue',
        daysAgo: 1,
        up: 14,
        down: 0,
        body: "saw this on caseoh's stream and had to try it. the injury system is actually crazy for a free game",
        replies: [
          { id: 'pd-1-r1', author: 'GurryGames', avatar: 'green', daysAgo: 0.6, up: 5, down: 0, body: 'thanks for playing! glad you like it' }
        ]
      },
      {
        id: 'pd-2',
        author: 'soggypixel',
        avatar: 'gold',
        daysAgo: 3,
        up: 9,
        down: 0,
        body: 'physics gun + stairs is the best combo lol'
      },
      {
        id: 'pd-3',
        author: 'kuro_kage17',
        avatar: 'red',
        daysAgo: 5,
        up: 6,
        down: 0,
        body: 'runs fine on my old gtx 1650, nice'
      },
      {
        id: 'pd-4',
        author: 'tofu_ghost',
        avatar: 'cyan',
        daysAgo: 8,
        up: 4,
        down: 0,
        body: 'any plans for more maps?',
        replies: [
          { id: 'pd-4-r1', author: 'GurryGames', avatar: 'green', daysAgo: 7, up: 5, down: 0, body: "yes, working on new stuff for the next project. will post updates when it's ready" }
        ]
      },
      {
        id: 'pd-5',
        author: 'quietpossum',
        avatar: 'blue',
        daysAgo: 11,
        up: 7,
        down: 1,
        body: 'downloaded and extracted fine. windows defender flagged it at first but the guide on the site helped',
        replies: [
          { id: 'pd-5-r1', author: 'GurryGames', avatar: 'green', daysAgo: 10, up: 4, down: 0, body: 'yeah unsigned builds always get that warning, thanks for reading the guide' }
        ]
      },
      {
        id: 'pd-6',
        author: 'sleepymoth',
        avatar: 'red',
        daysAgo: 16,
        up: 5,
        down: 0,
        body: 'the zombie mode is simple but honestly fun'
      },
      {
        id: 'pd-7',
        author: 'crispytoad',
        avatar: 'gold',
        daysAgo: 23,
        up: 2,
        down: 0,
        body: 'how big is the download?',
        replies: [
          { id: 'pd-7-r1', author: 'GurryGames', avatar: 'green', daysAgo: 22, up: 4, down: 0, body: '51 MB, single zip' }
        ]
      },
      {
        id: 'pd-8',
        author: 'cocobeans',
        avatar: 'cyan',
        daysAgo: 34,
        up: 3,
        down: 1,
        body: 'good game but i suck at aiming lol'
      }
    ]
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function random() {
    if (window.crypto && window.crypto.getRandomValues) {
      var values = new Uint32Array(1);
      window.crypto.getRandomValues(values);
      return values[0] / 4294967296;
    }
    return Math.random();
  }

  function load(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var value = JSON.parse(raw);
      return value && typeof value === 'object' ? value : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Posting still works until the page reloads when storage is blocked. */
    }
  }

  function makeGuest() {
    var adjectives = ['sleepy', 'pixel', 'dead', 'tofu', 'spooky', 'vhs', 'static', 'quiet', 'feral', 'lucky', 'tiny', 'moldy', 'velvet', 'soggy', 'cosmic', 'crispy', 'hollow', 'noisy', 'pale', 'rusty'];
    var nouns = ['frog', 'moth', 'ghost', 'deak', 'tape', 'crayon', 'crow', 'toad', 'lamp', 'goblin', 'comet', 'bug', 'sock', 'door', 'phone', 'ghoul', 'possum', 'slug', 'bean', 'pixel'];
    var first = adjectives[Math.floor(random() * adjectives.length)];
    var second = nouns[Math.floor(random() * nouns.length)];
    var digits = String(Math.floor(random() * 900) + 10);
    var style = Math.floor(random() * 4);
    var name;
    if (style === 0) name = first + second + digits;
    else if (style === 1) name = first + '_' + second + digits.slice(0, 2);
    else if (style === 2) name = first + second + '_' + digits;
    else name = first + '.' + second + digits.slice(0, 2);
    return {
      name: name,
      avatar: AVATAR_KEYS[Math.floor(random() * AVATAR_KEYS.length)]
    };
  }

  function getGuest() {
    var guest = load('gurry-guest-v1', null);
    if (guest && typeof guest.name === 'string' && AVATARS[guest.avatar]) return guest;
    guest = makeGuest();
    save('gurry-guest-v1', guest);
    return guest;
  }

  function formatTime(time) {
    var diff = Math.max(0, Date.now() - time);
    var minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return minutes + (minutes === 1 ? ' minute ago' : ' minutes ago');
    var hours = Math.floor(diff / 3600000);
    if (hours < 24) return hours + (hours === 1 ? ' hour ago' : ' hours ago');
    var days = Math.floor(diff / DAY);
    if (days < 60) return days + (days === 1 ? ' day ago' : ' days ago');
    var months = Math.floor(days / 30);
    return months + (months === 1 ? ' month ago' : ' months ago');
  }

  function seedNode(comment) {
    return {
      id: comment.id,
      author: comment.author,
      avatar: AVATARS[comment.avatar] ? comment.avatar : 'green',
      body: comment.body,
      time: Date.now() - comment.daysAgo * DAY,
      up: comment.up || 0,
      down: comment.down || 0,
      replies: (comment.replies || []).map(seedNode)
    };
  }

  function buildTree(seed, added) {
    var roots = seed.map(seedNode);
    var byId = {};
    function index(node) {
      byId[node.id] = node;
      node.replies.forEach(index);
    }
    roots.forEach(index);

    added.slice().sort(function (a, b) {
      return (a.createdAt || 0) - (b.createdAt || 0);
    }).forEach(function (entry) {
      if (!entry || !entry.id || typeof entry.body !== 'string') return;
      var node = {
        id: entry.id,
        author: typeof entry.name === 'string' ? entry.name : 'guest',
        avatar: AVATARS[entry.avatar] ? entry.avatar : 'green',
        body: entry.body,
        time: entry.createdAt || Date.now(),
        up: 0,
        down: 0,
        replies: []
      };
      byId[node.id] = node;
      var parent = entry.parentId && byId[entry.parentId];
      if (parent) parent.replies.push(node);
      else roots.unshift(node);
    });
    return roots;
  }

  function countThreads(list) {
    return list.reduce(function (total, node) {
      return total + 1 + countThreads(node.replies);
    }, 0);
  }

  function mount(section) {
    var game = section.getAttribute('data-comments');
    var seed = THREADS[game];
    if (!seed) return;

    var addedKey = 'gurry-comments-v1:' + game;
    var votesKey = 'gurry-comment-votes-v1:' + game;
    var stored = load(addedKey, []);
    var added = Array.isArray(stored) ? stored : [];
    var storedVotes = load(votesKey, {});
    var votes = storedVotes && typeof storedVotes === 'object' ? storedVotes : {};
    var guest = getGuest();

    var heading = make('h2', '', 'Comments');
    heading.id = 'comments-title';

    var form = make('form', 'gc-form');
    form.setAttribute('novalidate', '');
    var label = make('label', 'gc-form-label', 'Leave a comment');
    var textId = 'gc-body-' + game;
    label.htmlFor = textId;

    var identity = make('div', 'gc-identity');
    var identityAvatar = make('img');
    identityAvatar.src = AVATARS[guest.avatar];
    identityAvatar.alt = '';
    identityAvatar.width = 24;
    identityAvatar.height = 24;
    identity.appendChild(identityAvatar);
    var identityText = make('span');
    identityText.appendChild(document.createTextNode('No account needed. Posting as '));
    identityText.appendChild(make('strong', '', guest.name));
    identity.appendChild(identityText);

    var textarea = make('textarea', 'gc-textarea');
    textarea.id = textId;
    textarea.name = 'comment';
    textarea.rows = 4;
    textarea.maxLength = MAX_BODY;
    textarea.required = true;
    textarea.placeholder = 'Write a comment...';

    var formActions = make('div', 'gc-form-actions');
    var submit = make('button', 'gc-submit', 'Post comment');
    submit.type = 'submit';
    formActions.appendChild(submit);

    form.appendChild(label);
    form.appendChild(identity);
    form.appendChild(textarea);
    form.appendChild(formActions);

    var status = make('p', 'gc-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');

    var pager = make('div', 'gc-pager');
    var list = make('div', 'gc-list');

    section.appendChild(heading);
    section.appendChild(form);
    section.appendChild(status);
    section.appendChild(pager);
    section.appendChild(list);

    function renderVoteButton(direction, node) {
      var button = make('button', 'gc-vote-btn');
      button.type = 'button';
      button.setAttribute('data-gc-action', direction);
      button.setAttribute('data-id', node.id);
      button.setAttribute('aria-label', (direction === 'up' ? 'Upvote' : 'Downvote') + ' comment by ' + node.author);
      button.setAttribute('aria-pressed', votes[node.id] === direction ? 'true' : 'false');
      button.title = direction === 'up' ? 'Vote up' : 'Vote down';
      if (votes[node.id] === direction) button.className += ' voted';
      button.innerHTML = '<svg class="gc-vote-icon" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><polygon points="' +
        (direction === 'up' ? '2 18 12 6 22 18' : '2 6 12 18 22 6') + '"></polygon></svg>';
      return button;
    }

    function renderComment(node, depth) {
      var wrap = make('div', 'gc-thread');
      var article = make('article', 'gc-comment');
      article.setAttribute('data-comment-id', node.id);

      var voteColumn = make('div', 'gc-votes');
      voteColumn.appendChild(renderVoteButton('up', node));
      voteColumn.appendChild(renderVoteButton('down', node));

      var avatar = make('img', 'gc-avatar');
      avatar.src = AVATARS[node.avatar] || AVATARS.green;
      avatar.alt = '';
      avatar.width = 40;
      avatar.height = 40;
      avatar.loading = 'lazy';
      avatar.decoding = 'async';

      var main = make('div', 'gc-comment-main');
      var header = make('div', 'gc-header');
      header.appendChild(make('span', 'gc-author', node.author));
      var date = make('time', 'gc-date', formatTime(node.time));
      date.dateTime = new Date(node.time).toISOString();
      header.appendChild(date);

      var upCount = node.up + (votes[node.id] === 'up' ? 1 : 0);
      var downCount = node.down + (votes[node.id] === 'down' ? 1 : 0);
      if (upCount > 0) header.appendChild(make('span', 'gc-upvotes', '(+' + upCount + ')'));
      if (downCount > 0) header.appendChild(make('span', 'gc-downvotes', '(-' + downCount + ')'));

      var body = make('div', 'gc-body', node.body);
      var footer = make('div', 'gc-footer');
      var reply = make('button', 'gc-reply-btn', 'Reply');
      reply.type = 'button';
      reply.setAttribute('data-gc-action', 'reply');
      reply.setAttribute('data-id', node.id);
      reply.setAttribute('aria-expanded', 'false');
      footer.appendChild(reply);

      main.appendChild(header);
      main.appendChild(body);
      main.appendChild(footer);

      article.appendChild(voteColumn);
      article.appendChild(avatar);
      article.appendChild(main);
      wrap.appendChild(article);

      if (node.replies.length) {
        var replies = make('div', 'gc-replies');
        node.replies.forEach(function (child) {
          replies.appendChild(renderComment(child, depth + 1));
        });
        wrap.appendChild(replies);
      }
      return wrap;
    }

    function render() {
      var roots = buildTree(seed, added);
      var total = countThreads(roots);
      pager.textContent = 'Viewing most recent comments 1 to ' + total + ' of ' + total;
      list.textContent = '';
      roots.forEach(function (node) {
        list.appendChild(renderComment(node, 1));
      });
    }

    function closeReplyForms() {
      var forms = list.querySelectorAll('.gc-reply-form');
      for (var i = 0; i < forms.length; i++) {
        if (forms[i].parentNode) forms[i].parentNode.removeChild(forms[i]);
      }
      var buttons = list.querySelectorAll('.gc-reply-btn');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute('aria-expanded', 'false');
      }
    }

    function openReplyForm(button) {
      var wasOpen = button.getAttribute('aria-expanded') === 'true';
      closeReplyForms();
      if (wasOpen) return;

      var id = button.getAttribute('data-id');
      var article = button;
      while (article && article !== list && !(article.classList && article.classList.contains('gc-comment'))) {
        article = article.parentNode;
      }
      if (!article || article === list) return;
      var authorNode = article.querySelector('.gc-author');
      var author = authorNode ? authorNode.textContent : 'this comment';

      var replyForm = make('form', 'gc-reply-form');
      replyForm.setAttribute('novalidate', '');
      replyForm.setAttribute('data-gc-reply-form', '');
      replyForm.setAttribute('data-parent-id', id);

      var replyLabel = make('label', 'gc-reply-label', 'Reply to ' + author);
      var replyId = 'gc-reply-' + id;
      replyLabel.htmlFor = replyId;

      var replyText = make('textarea', 'gc-textarea');
      replyText.id = replyId;
      replyText.name = 'reply';
      replyText.rows = 2;
      replyText.maxLength = MAX_BODY;
      replyText.required = true;
      replyText.placeholder = 'Write a reply...';

      var replyActions = make('div', 'gc-reply-actions');
      var postReply = make('button', 'gc-submit gc-submit-small', 'Post reply');
      postReply.type = 'submit';
      var cancel = make('button', 'gc-cancel-btn', 'Cancel');
      cancel.type = 'button';
      cancel.setAttribute('data-gc-action', 'cancel-reply');
      replyActions.appendChild(postReply);
      replyActions.appendChild(cancel);

      replyForm.appendChild(replyLabel);
      replyForm.appendChild(replyText);
      replyForm.appendChild(replyActions);
      article.appendChild(replyForm);
      button.setAttribute('aria-expanded', 'true');
      replyText.focus();
    }

    function addEntry(parentId, text) {
      var entry = {
        id: 'u-' + Date.now().toString(36) + '-' + Math.floor(random() * 1679616).toString(36),
        parentId: parentId || null,
        name: guest.name,
        avatar: guest.avatar,
        body: text,
        createdAt: Date.now()
      };
      added.push(entry);
      save(addedKey, added);
      return entry;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var text = textarea.value.trim();
      if (!text) {
        status.textContent = 'Write a comment first.';
        textarea.focus();
        return;
      }
      if (text.length > MAX_BODY) text = text.slice(0, MAX_BODY);
      addEntry(null, text);
      textarea.value = '';
      render();
      status.textContent = 'Comment posted as ' + guest.name + '.';
    });

    list.addEventListener('click', function (event) {
      var target = event.target;
      var actionNode = null;
      while (target && target !== list) {
        if (target.nodeType === 1 && target.hasAttribute('data-gc-action')) {
          actionNode = target;
          break;
        }
        target = target.parentNode;
      }
      if (!actionNode) return;
      var action = actionNode.getAttribute('data-gc-action');
      if (action === 'reply') {
        openReplyForm(actionNode);
      } else if (action === 'cancel-reply') {
        var formNode = actionNode;
        while (formNode && formNode !== list && !(formNode.classList && formNode.classList.contains('gc-reply-form'))) {
          formNode = formNode.parentNode;
        }
        if (formNode && formNode !== list) {
          var parent = formNode.parentNode;
          var commentId = formNode.getAttribute('data-parent-id');
          if (parent) parent.removeChild(formNode);
          var replyBtn = list.querySelector('.gc-reply-btn[data-id="' + commentId + '"]');
          if (replyBtn) {
            replyBtn.setAttribute('aria-expanded', 'false');
            replyBtn.focus();
          }
        }
      } else if (action === 'up' || action === 'down') {
        var id = actionNode.getAttribute('data-id');
        if (votes[id] === action) delete votes[id];
        else votes[id] = action;
        save(votesKey, votes);
        render();
        var buttons = list.querySelectorAll('.gc-vote-btn');
        for (var i = 0; i < buttons.length; i++) {
          if (buttons[i].getAttribute('data-gc-action') === action && buttons[i].getAttribute('data-id') === id) {
            buttons[i].focus();
            break;
          }
        }
      }
    });

    list.addEventListener('submit', function (event) {
      var replyForm = event.target;
      if (!replyForm || !replyForm.classList || !replyForm.classList.contains('gc-reply-form')) return;
      event.preventDefault();
      var replyText = replyForm.querySelector('textarea');
      if (!replyText) return;
      var text = replyText.value.trim();
      if (!text) {
        status.textContent = 'Write a reply first.';
        replyText.focus();
        return;
      }
      if (text.length > MAX_BODY) text = text.slice(0, MAX_BODY);
      addEntry(replyForm.getAttribute('data-parent-id'), text);
      render();
      status.textContent = 'Reply posted as ' + guest.name + '.';
    });

    render();
  }

  var sections = document.querySelectorAll('[data-comments]');
  for (var i = 0; i < sections.length; i++) {
    mount(sections[i]);
  }
})();
