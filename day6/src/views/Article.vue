<template>
  <div class="article-page">
    <div
      v-for="item in articles"
      :key="item.id"
      @click="$router.push(`/detail/${item.id}`)"
      class="article-item">
      <div class="head">
        <img :src="item.creatorAvatar" alt="" />
        <div class="con">
          <p class="title">{{ item.stem }}</p>
          <p class="other">{{ item.creatorName }} | {{ item.createdAt }}</p>
        </div>
      </div>
      <div class="body">
        {{ item.content }}
      </div>
      <div class="foot">点赞 {{ item.likeCount }} | 浏览 {{ item.views }}</div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'ArticlePage',
  data () {
    return {
      articles: []
    };
  },
  async created () {
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
      this.articles = res.data.map(item => ({
        id: item.id,
        stem: item.title,
        content: item.body,
        creatorName: `用户${item.userId}`,
        creatorAvatar: `https://picsum.photos/200/200?random=${item.id}`,
        createdAt: '2025',
        likeCount: Math.floor(Math.random() * 1000),
        views: Math.floor(Math.random() * 10000)
      }));
    } catch (err) {
      console.error('接口请求失败：', err);
    }
  }
};
</script>

<style lang="less" scoped>
.article-page {
  background: #ffffff;
}
.article-item {
  margin-bottom: 10px;
  background: #fff;
  padding: 10px 15px;
  .head {
    display: flex;
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }
    .con {
      flex: 1;
      overflow: hidden;
      padding-left: 15px;
      p {
        margin: 0;
        line-height: 1.5;
        &.title {
          text-overflow: ellipsis;
          overflow: hidden;
          width: 100%;
          white-space: nowrap;
        }
        &.other {
          font-size: 10px;
          color: #000000;
        }
      }
    }
  }
  .body {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-top: 10px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .foot {
    font-size: 12px;
    color: #999;
    margin-top: 10px;
  }
}
</style>