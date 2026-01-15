<template>
  <div class="article-detail-page" v-if="article.id">
    <nav class="nav">
      <span @click="$router.back()" class="back">&lt;</span>
      面经详情
    </nav>
    <header class="header">
      <h1>{{ article.stem }}</h1>
      <p>{{ article.createdAt }} | {{ article.views }} 浏览量 | {{ article.likeCount }} 点赞数</p>
      <p>
        <img :src="article.creatorAvatar" alt="作者头像">
        <span>{{ article.creatorName }}</span>
      </p>
    </header>
    <main class="body">
      {{ article.content }}
    </main>
  </div>
  <div v-else class="empty">加载中...</div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'ArticleDetailPage',
  data () {
    return {
      article: {}
    };
  },
  async created () {
    try {
      const id = this.$route.params.id;
      const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
      this.article = {
        id: data.id,
        stem: data.title,
        content: data.body,
        creatorName: `用户${data.userId}`,
        creatorAvatar: `https://picsum.photos/200/200?random=${data.id}`,
        createdAt: '2025',
        likeCount: Math.floor(Math.random() * 1000),
        views: Math.floor(Math.random() * 10000)
      };
    } catch (err) {
      console.error('详情页接口请求失败：', err);
      this.article = { id: null };
    }
  }
};
</script>

<style lang="less" scoped>
.article-detail-page {
  .nav {
    height: 44px;
    border-bottom: 1px solid #e4e4e4;
    line-height: 44px;
    text-align: center;
    position: relative;
    .back {
      font-size: 18px;
      color: #666;
      position: absolute;
      left: 10px;
      top: 0;
      transform: scale(1, 1.5);
      cursor: pointer;
    }
  }
  .header {
     padding: 15px;
     h1 {
       margin: 0 0 10px 0;
       font-size: 18px;
       line-height: 1.5;
     }
     p {
       margin: 8px 0;
       color: #999;
       font-size: 12px;
       display: flex;
       align-items: center;
       gap: 8px;
     }
     img {
       width: 40px;
       height: 40px;
       border-radius: 50%;
       overflow: hidden;
     }
  }
  .body {
     padding: 15px;
     font-size: 14px;
     line-height: 1.8;
     color: #333;
  }
}
// 空状态样式
.empty {
  padding: 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}
</style>