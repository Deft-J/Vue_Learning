<template>
  <li class="base-goods-item">
    <a href="#">
      <div class="pic">
        <img src="@/assets/images/goods1.png" alt="" />
      </div>
      <div class="txt">
        <h4>KN95级莫兰迪色防护口罩</h4>
        <p>¥ <span>79</span></p>
      </div>
    </a>
  </li>
</template>

<script>
export default {}
</script>

<style>
.base-goods-item {
  width: 300px;
  height: 400px;
  background-color: #ffffff;
}
.base-goods-item {
  display: block;
}
.base-goods-item .pic {
  width: 300px;
  height: 300px;
}
.base-goods-item .txt {
  text-align: center;
}
.base-goods-item h4 {
  margin-top: 20px;
  margin-bottom: 10px;
  font-size: 20px;
}
.base-goods-item p {
  font-size: 20px;
  color: #000000;
}
.base-goods-item p span {
  font-size: 25px;
}
</style>
